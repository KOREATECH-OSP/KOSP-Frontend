import { ApiException, clientApiClient } from './client';
import { API_BASE_URL } from './config';
import type {
  PermissionResponse,
  PermissionListResponse,
  PolicyResponse,
  PolicyDetailResponse,
  PolicyListResponse,
  PolicyCreateRequest,
  PolicyUpdateRequest,
  RoleResponse,
  RoleListResponse,
  RoleCreateRequest,
  RoleUpdateRequest,
  AdminUserListResponse,
  AdminUserResponse,
  AdminUserUpdateRequest,
  AdminChallengeResponse,
  AdminChallengeListResponse,
  AdminChallengeCreateRequest,
  AdminChallengeUpdateRequest,
  AdminNoticeResponse,
  AdminNoticeListResponse,
  AdminNoticeCreateRequest,
  AdminNoticeUpdateRequest,
  AdminReportResponse,
  AdminReportListResponse,
  AdminArticleResponse,
  AdminArticleListResponse,
  AdminSearchResponse,
  PointTransactionRequest,
  PointHistoryResponse,
  AdminSeasonListResponse,
  AdminSeasonCreateRequest,
  AdminSeasonUpdateRequest,
  AnalyticsSummaryResponse,
  DailyAnalyticsResponse,
  MonthlyAnalyticsResponse,
} from '@/types/admin';

interface AuthOptions {
  accessToken: string;
}

// ============================================
// Permission APIs (Read-only)
// ============================================

/**
 * 권한 목록 조회
 */
export async function getPermissions(auth: AuthOptions): Promise<PermissionListResponse> {
  const permissions = await clientApiClient<PermissionResponse[]>('/v1/admin/permissions', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
  return { permissions };
}

/**
 * 단일 권한 조회 (by name)
 */
export async function getPermission(
  permissionName: string,
  auth: AuthOptions
): Promise<PermissionResponse> {
  return clientApiClient<PermissionResponse>(`/v1/admin/permissions/${encodeURIComponent(permissionName)}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

// ============================================
// Policy APIs
// ============================================

/**
 * 정책 목록 조회
 */
export async function getPolicies(auth: AuthOptions): Promise<PolicyListResponse> {
  const policies = await clientApiClient<PolicyResponse[]>('/v1/admin/policies', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
  return { policies };
}

/**
 * 단일 정책 조회 (by name) - 권한 정보 포함
 */
export async function getPolicy(
  policyName: string,
  auth: AuthOptions
): Promise<PolicyDetailResponse> {
  return clientApiClient<PolicyDetailResponse>(`/v1/admin/policies/${encodeURIComponent(policyName)}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 정책 생성
 */
export async function createPolicy(
  data: PolicyCreateRequest,
  auth: AuthOptions
): Promise<PolicyResponse> {
  return clientApiClient<PolicyResponse>('/v1/admin/policies', {
    method: 'POST',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 정책 수정 (by name)
 */
export async function updatePolicy(
  policyName: string,
  data: PolicyUpdateRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/policies/${encodeURIComponent(policyName)}`, {
    method: 'PUT',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 정책 삭제 (by name)
 */
export async function deletePolicy(
  policyName: string,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/policies/${encodeURIComponent(policyName)}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

/**
 * 정책에 권한 추가 (by name)
 */
export async function attachPermissionToPolicy(
  policyName: string,
  permissionName: string,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/policies/${encodeURIComponent(policyName)}/permissions`, {
    method: 'POST',
    body: { permissionName },
    accessToken: auth.accessToken,
  });
}

/**
 * 정책에서 권한 제거 (by name)
 */
export async function detachPermissionFromPolicy(
  policyName: string,
  permissionName: string,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/policies/${encodeURIComponent(policyName)}/permissions/${encodeURIComponent(permissionName)}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

// ============================================
// Role APIs
// ============================================

/**
 * 역할 목록 조회
 */
export async function getRoles(auth: AuthOptions): Promise<RoleListResponse> {
  const roles = await clientApiClient<RoleResponse[]>('/v1/admin/roles', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
  return { roles };
}

/**
 * 단일 역할 조회 (by name)
 */
export async function getRole(
  roleName: string,
  auth: AuthOptions
): Promise<RoleResponse> {
  return clientApiClient<RoleResponse>(`/v1/admin/roles/${encodeURIComponent(roleName)}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 역할 생성
 */
export async function createRole(
  data: RoleCreateRequest,
  auth: AuthOptions
): Promise<RoleResponse> {
  return clientApiClient<RoleResponse>('/v1/admin/roles', {
    method: 'POST',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 역할 수정 (by name)
 */
export async function updateRole(
  roleName: string,
  data: RoleUpdateRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/roles/${encodeURIComponent(roleName)}`, {
    method: 'PUT',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 역할 삭제 (by name)
 */
export async function deleteRole(
  roleName: string,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/roles/${encodeURIComponent(roleName)}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

/**
 * 역할에 정책 추가 (by name)
 */
export async function attachPolicyToRole(
  roleName: string,
  policyName: string,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/roles/${encodeURIComponent(roleName)}/policies`, {
    method: 'POST',
    body: { policyName },
    accessToken: auth.accessToken,
  });
}

/**
 * 역할에서 정책 제거 (by name)
 */
export async function detachPolicyFromRole(
  roleName: string,
  policyName: string,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/roles/${encodeURIComponent(roleName)}/policies/${encodeURIComponent(policyName)}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

// ============================================
// User Management APIs
// ============================================

interface GetUsersParams {
  page?: number;
  size?: number;
}

const ADMIN_USER_SCAN_PAGE_SIZE = 100;

/**
 * 회원 목록 조회 (관리자용)
 */
export async function getAdminUsers(
  params: GetUsersParams,
  auth: AuthOptions
): Promise<AdminUserListResponse> {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', String(params.page - 1));
  if (params.size !== undefined) queryParams.append('size', String(params.size));

  const queryString = queryParams.toString();
  const endpoint = `/v1/admin/users${queryString ? `?${queryString}` : ''}`;

  return clientApiClient<AdminUserListResponse>(endpoint, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 회원 정보 수정 (관리자용)
 */
export async function updateAdminUser(
  userId: number,
  data: AdminUserUpdateRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/users/${userId}`, {
    method: 'PUT',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 사용자 단건 조회 대체
 * 관리 API 명세에 단건 GET이 없어 목록 API를 순회하여 사용자를 찾음
 */
export async function getAdminUserById(
  userId: number,
  auth: AuthOptions
): Promise<AdminUserResponse> {
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const data = await getAdminUsers({ page, size: ADMIN_USER_SCAN_PAGE_SIZE }, auth);
    const found = data.users.find((user) => user.id === userId);

    if (found) {
      return found;
    }

    totalPages = data.totalPages || 1;
    page += 1;
  }

  throw new ApiException(404, '사용자를 찾을 수 없습니다.');
}

/**
 * 회원 강제 탈퇴 (관리자용)
 */
export async function deleteAdminUser(
  userId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/users/${userId}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

/**
 * 회원 역할 변경 (역할 배열 전체 교체)
 */
export async function updateUserRoles(
  userId: number,
  roles: string[],
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/users/${userId}/roles`, {
    method: 'PUT',
    body: { roles },
    accessToken: auth.accessToken,
  });
}

// ============================================
// Challenge Management APIs
// ============================================

/**
 * 챌린지 목록 조회
 */
export async function getAdminChallenges(
  auth: AuthOptions
): Promise<AdminChallengeResponse[]> {
  const response = await clientApiClient<AdminChallengeListResponse>('/v1/admin/challenges', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
  return response.challenges || [];
}

/**
 * 챌린지 상세 조회
 */
export async function getAdminChallenge(
  challengeId: number,
  auth: AuthOptions
): Promise<AdminChallengeResponse> {
  return clientApiClient<AdminChallengeResponse>(`/v1/admin/challenges/${challengeId}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 챌린지 생성
 */
export async function createAdminChallenge(
  data: AdminChallengeCreateRequest,
  auth: AuthOptions
): Promise<AdminChallengeResponse> {
  return clientApiClient<AdminChallengeResponse>('/v1/admin/challenges', {
    method: 'POST',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 챌린지 수정
 */
export async function updateAdminChallenge(
  challengeId: number,
  data: AdminChallengeUpdateRequest,
  auth: AuthOptions
): Promise<AdminChallengeResponse> {
  return clientApiClient<AdminChallengeResponse>(`/v1/admin/challenges/${challengeId}`, {
    method: 'PUT',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 챌린지 삭제
 */
export async function deleteAdminChallenge(
  challengeId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/challenges/${challengeId}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

/**
 * SpEL 변수 목록 조회
 */
export interface SpelVariable {
  path: string;
  description: string;
  type: string;
}

export interface SpelExample {
  condition: string;
  description: string;
}

export interface SpelVariablesResponse {
  variables: SpelVariable[];
  examples: SpelExample[];
}

export async function getSpelVariables(
  auth: AuthOptions
): Promise<SpelVariablesResponse> {
  return clientApiClient<SpelVariablesResponse>('/v1/admin/challenges/spel-variables', {
    method: 'GET',
    accessToken: auth.accessToken,
  });
}

// ============================================
// Notice Management APIs
// ============================================

/**
 * 공지사항 작성
 */
export async function createAdminNotice(
  data: AdminNoticeCreateRequest,
  auth: AuthOptions
): Promise<AdminNoticeResponse> {
  return clientApiClient<AdminNoticeResponse>('/v1/admin/notices', {
    method: 'POST',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 공지사항 수정
 */
export async function updateAdminNotice(
  noticeId: number,
  data: AdminNoticeUpdateRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/notices/${noticeId}`, {
    method: 'PUT',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 공지사항 삭제
 */
export async function deleteAdminNotice(
  noticeId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/notices/${noticeId}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

/**
 * 공지사항 목록 조회 (커뮤니티 API 사용 - boardId=3이 공지사항)
 */
export async function getAdminNotices(
  auth: AuthOptions,
  page: number = 0,
  size: number = 20
): Promise<AdminNoticeListResponse> {
  try {
    const response = await clientApiClient<AdminNoticeListResponse>(
      `/v1/community/articles?boardId=3&page=${page}&size=${size}`,
      {
        accessToken: auth.accessToken,
        cache: 'no-store',
      }
    );
    return {
      posts: response.posts || [],
      pagination: response.pagination || { currentPage: 0, totalPages: 1, totalItems: 0 },
    };
  } catch {
    return {
      posts: [],
      pagination: { currentPage: 0, totalPages: 1, totalItems: 0 },
    };
  }
}

// ============================================
// Article Management APIs
// ============================================

/**
 * 게시글 목록 조회 (관리자용)
 */
export async function getAdminArticles(
  auth: AuthOptions,
  boardId?: number,
  page: number = 0,
  size: number = 20
): Promise<AdminArticleListResponse> {
  const queryParams = new URLSearchParams();
  if (boardId !== undefined) queryParams.append('boardId', String(boardId));
  queryParams.append('page', String(page));
  queryParams.append('size', String(size));

  return clientApiClient<AdminArticleListResponse>(`/v1/admin/articles?${queryParams.toString()}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 게시글 상세 조회 (관리자용)
 */
export async function getAdminArticle(
  articleId: number,
  auth: AuthOptions
): Promise<AdminArticleResponse> {
  return clientApiClient<AdminArticleResponse>(`/v1/admin/articles/${articleId}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 게시글 삭제 (관리자용)
 */
export async function deleteAdminArticle(
  articleId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/articles/${articleId}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

// ============================================
// Report Management APIs
// ============================================

/**
 * 신고 목록 조회
 */
export async function getAdminReports(
  auth: AuthOptions
): Promise<AdminReportListResponse> {
  const reports = await clientApiClient<AdminReportResponse[]>('/v1/admin/reports', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
  return { reports };
}

/**
 * 신고 처리
 */
export async function processAdminReport(
  reportId: number,
  action: 'DELETE_CONTENT' | 'REJECT',
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/reports/${reportId}`, {
    method: 'POST',
    body: { action },
    accessToken: auth.accessToken,
  });
}

// ============================================
// Banner API
// ============================================

export interface BannerSettingResponse {
  isActive: boolean;
}

/**
 * 배너 표시 여부 조회
 */
export async function getBannerStatus(auth: AuthOptions): Promise<BannerSettingResponse> {
  return clientApiClient<BannerSettingResponse>('/v1/banner', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 배너 표시 여부 토글
 */
export async function toggleBanner(auth: AuthOptions): Promise<BannerSettingResponse> {
  return clientApiClient<BannerSettingResponse>('/v1/admin/banner/toggle', {
    method: 'PATCH',
    accessToken: auth.accessToken,
  });
}

// ============================================
// Search API
// ============================================

/**
 * 통합 검색 (관리자용)
 */
export async function adminSearch(
  keyword: string,
  type: 'USER' | 'ARTICLE' | 'ALL',
  auth: AuthOptions
): Promise<AdminSearchResponse> {
  const queryParams = new URLSearchParams();
  queryParams.append('keyword', keyword);
  queryParams.append('type', type);

  return clientApiClient<AdminSearchResponse>(`/v1/admin/search?${queryParams.toString()}`, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

// ============================================
// Point Management APIs
// ============================================

/**
 * 사용자 포인트 변경 (적립/회수)
 * @param userId 사용자 ID
 * @param data point: 양수면 적립, 음수면 회수 / reason: 변경 사유
 */
export async function updateUserPoints(
  userId: number,
  data: PointTransactionRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/points/users/${userId}`, {
    method: 'POST',
    body: data,
    accessToken: auth.accessToken,
  });
}

/**
 * 사용자 포인트 내역 조회
 */
export async function getUserPointHistory(
  userId: number,
  params: { page?: number; size?: number },
  auth: AuthOptions
): Promise<PointHistoryResponse> {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', String(params.page));
  if (params.size !== undefined) queryParams.append('size', String(params.size));

  const queryString = queryParams.toString();
  const endpoint = `/v1/admin/points/users/${userId}/history${queryString ? `?${queryString}` : ''}`;

  return clientApiClient<PointHistoryResponse>(endpoint, {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

// ============================================
// Contact API
// ============================================

export interface AdminContactResponse {
  email: string;
}

export interface AdminContactUpdateRequest {
  email: string;
}

/**
 * 관리자 연락처 조회 (Footer용)
 */
export async function getAdminContact(auth: AuthOptions): Promise<AdminContactResponse> {
  return clientApiClient<AdminContactResponse>('/v1/admin/contact', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 관리자 연락처 수정
 */
export async function updateAdminContact(
  data: AdminContactUpdateRequest,
  auth: AuthOptions
): Promise<AdminContactResponse> {
  return clientApiClient<AdminContactResponse>('/v1/admin/contact', {
    method: 'PUT',
    body: data,
    accessToken: auth.accessToken,
  });
}


// ============================================
// Admin Title Image APIs
// ============================================

/**
 * 칭호 아이콘 URL 수정 (URL 직접 입력, 관리자 전용)
 */
export async function adminUpdateTitleImage(
  titleId: number,
  iconUrl: string | null,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/titles/${titleId}/image`, {
    method: 'PATCH',
    body: { iconUrl },
    accessToken: auth.accessToken,
  });
}

/**
 * 칭호 이미지 파일 업로드 (관리자 전용)
 * multipart/form-data 전송 — clientApiClient 대신 fetch 직접 사용
 */
export async function adminUploadTitleImage(
  titleId: number,
  file: File,
  auth: AuthOptions
): Promise<{ iconUrl: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE_URL}/v1/admin/titles/${titleId}/image`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${auth.accessToken}`,
    },
    body: formData,
    credentials: 'include',
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    let message = `업로드 실패 (${response.status})`;
    try { message = JSON.parse(text).message ?? message; } catch { /* ignore */ }
    throw new ApiException(response.status, message);
  }

  return response.json() as Promise<{ iconUrl: string }>;
}

// ============================================
// Season APIs
// ============================================

/**
 * 시즌 랭킹 배치 강제 실행
 */
export async function runSeasonRankingBatch(auth: AuthOptions): Promise<void> {
  await clientApiClient<void>('/v1/admin/seasons/batch/ranking', {
    method: 'POST',
    accessToken: auth.accessToken,
  });
}

// ============================================
// Season Project APIs
// ============================================

import type {
  AdminCurrentSeasonResponse,
  AdminSeasonProjectListResponse,
  AdminSeasonProjectMemberListResponse,
  CollectionStatusListResponse,
  CollectionStatusDetailResponse,
} from '@/types/admin';

/**
 * 현재 활성 시즌 조회
 */
export async function getAdminCurrentSeason(auth: AuthOptions): Promise<AdminCurrentSeasonResponse> {
  return clientApiClient<AdminCurrentSeasonResponse>('/v1/admin/seasons/current', {
    accessToken: auth.accessToken,
  });
}

/**
 * 시즌 프로젝트 목록 조회
 */
export async function getAdminProjects(
  seasonId: number,
  page: number,
  auth: AuthOptions
): Promise<AdminSeasonProjectListResponse> {
  return clientApiClient<AdminSeasonProjectListResponse>(
    `/v1/admin/seasons/${seasonId}/projects?page=${page}&size=20`,
    { accessToken: auth.accessToken }
  );
}

/**
 * 시즌 프로젝트 생성
 */
export async function createAdminProject(
  seasonId: number,
  body: { name: string; projectLevel: number; note?: string },
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/${seasonId}/projects`, {
    method: 'POST',
    body,
    accessToken: auth.accessToken,
  });
}

/**
 * 프로젝트 참여자 목록 조회
 */
export async function getAdminProjectMembers(
  projectId: number,
  auth: AuthOptions
): Promise<AdminSeasonProjectMemberListResponse> {
  return clientApiClient<AdminSeasonProjectMemberListResponse>(
    `/v1/admin/seasons/projects/${projectId}/members`,
    { accessToken: auth.accessToken }
  );
}

/**
 * 프로젝트 참여자 추가
 */
export async function addAdminProjectMember(
  projectId: number,
  body: { userId: number; roleType: 'TEAM_LEAD' | 'PM' | 'MEMBER' },
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/projects/${projectId}/members`, {
    method: 'POST',
    body,
    accessToken: auth.accessToken,
  });
}

/**
 * 프로젝트 종료 및 점수 일괄 지급
 */
export async function closeAdminProject(projectId: number, auth: AuthOptions): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/projects/${projectId}/close`, {
    method: 'POST',
    accessToken: auth.accessToken,
  });
}

/**
 * 프로젝트 참여자 역할 변경
 */
export async function changeAdminProjectMemberRole(
  memberId: number,
  roleType: 'TEAM_LEAD' | 'PM' | 'MEMBER',
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/projects/members/${memberId}/role`, {
    method: 'PATCH',
    body: { roleType },
    accessToken: auth.accessToken,
  });
}

/**
 * 프로젝트 참여자 삭제
 */
export async function removeAdminProjectMember(
  memberId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/projects/members/${memberId}`, {
    method: 'DELETE',
    accessToken: auth.accessToken,
  });
}

// ============================================
// Season Management APIs
// ============================================

/**
 * 전체 시즌 목록 조회
 */
export async function getAdminSeasons(auth: AuthOptions): Promise<AdminSeasonListResponse> {
  return clientApiClient<AdminSeasonListResponse>('/v1/admin/seasons', {
    accessToken: auth.accessToken,
    cache: 'no-store',
  });
}

/**
 * 시즌 생성
 */
export async function createAdminSeason(
  body: AdminSeasonCreateRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>('/v1/admin/seasons', {
    method: 'POST',
    body,
    accessToken: auth.accessToken,
  });
}

/**
 * 시즌 정보 수정 (이름, 기간, 활성 여부)
 */
export async function updateAdminSeason(
  seasonId: number,
  body: AdminSeasonUpdateRequest,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/${seasonId}`, {
    method: 'PATCH',
    body,
    accessToken: auth.accessToken,
  });
}

/**
 * 시즌별 유저 수집 현황 조회
 */
export async function getCollectionStatus(
  seasonId: number,
  auth: AuthOptions
): Promise<CollectionStatusListResponse> {
  return clientApiClient<CollectionStatusListResponse>(
    `/v1/admin/seasons/${seasonId}/collection-status`,
    { accessToken: auth.accessToken, cache: 'no-store' }
  );
}

/**
 * 특정 유저 수집 현황 상세 조회 (레포지토리별)
 */
export async function getCollectionStatusDetail(
  seasonId: number,
  userId: number,
  auth: AuthOptions
): Promise<CollectionStatusDetailResponse> {
  return clientApiClient<CollectionStatusDetailResponse>(
    `/v1/admin/seasons/${seasonId}/collection-status/${userId}`,
    { accessToken: auth.accessToken, cache: 'no-store' }
  );
}

/**
 * 시즌 전체 유저 수집 강제 실행
 */
export async function forceCollectAll(
  seasonId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/${seasonId}/collection/force-all`, {
    method: 'POST',
    accessToken: auth.accessToken,
  });
}

/**
 * 특정 유저 수집 강제 실행
 */
export async function forceCollect(
  userId: number,
  auth: AuthOptions
): Promise<void> {
  await clientApiClient<void>(`/v1/admin/seasons/collection/${userId}/force`, {
    method: 'POST',
    accessToken: auth.accessToken,
  });
}

/**
 * 수집 큐 상태 조회 (현재 대기 메시지 수)
 */
export async function getQueueStatus(
  auth: AuthOptions
): Promise<{ pendingCount: number }> {
  return clientApiClient<{ pendingCount: number }>(
    `/v1/admin/seasons/collection/queue/status`,
    { accessToken: auth.accessToken }
  );
}

/**
 * 수집 큐 비우기 (RabbitMQ 대기 메시지 제거 + stuck 배치 잡 정리)
 */
export async function clearCollectionQueue(
  auth: AuthOptions
): Promise<{ purgedMessageCount: number; clearedJobCount: number }> {
  return clientApiClient<{ purgedMessageCount: number; clearedJobCount: number }>(
    `/v1/admin/seasons/collection/queue`,
    {
      method: 'DELETE',
      accessToken: auth.accessToken,
    }
  );
}

// ============================================
// Analytics APIs
// ============================================

/**
 * 오늘 DAU · 이번 달 MAU 요약
 */
export async function getAnalyticsSummary(auth: AuthOptions): Promise<AnalyticsSummaryResponse> {
  return clientApiClient<AnalyticsSummaryResponse>('/v1/admin/analytics/summary', {
    accessToken: auth.accessToken,
  });
}

/**
 * 날짜별 DAU 추이
 */
export async function getDailyAnalytics(
  params: { from?: string; to?: string },
  auth: AuthOptions
): Promise<DailyAnalyticsResponse> {
  const query = new URLSearchParams();
  if (params.from) query.set('from', params.from);
  if (params.to) query.set('to', params.to);
  const qs = query.toString() ? `?${query.toString()}` : '';
  return clientApiClient<DailyAnalyticsResponse>(`/v1/admin/analytics/daily${qs}`, {
    accessToken: auth.accessToken,
  });
}

/**
 * 월별 MAU 추이
 */
export async function getMonthlyAnalytics(
  params: { from?: string; to?: string },
  auth: AuthOptions
): Promise<MonthlyAnalyticsResponse> {
  const query = new URLSearchParams();
  if (params.from) query.set('from', params.from);
  if (params.to) query.set('to', params.to);
  const qs = query.toString() ? `?${query.toString()}` : '';
  return clientApiClient<MonthlyAnalyticsResponse>(`/v1/admin/analytics/monthly${qs}`, {
    accessToken: auth.accessToken,
  });
}
